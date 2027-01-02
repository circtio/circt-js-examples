# frozen_string_literal: true

# Optional differential test oracle. Run from a checkout alongside circt-rb
# and circt-rb-examples. The JS generators and their local tests use neither.
require 'json'
require 'fileutils'

packages = File.expand_path('../..', __dir__)
%w[circt-rb circt-rb-examples].each do |name|
  paths = Dir[File.join(packages, name, 'gems/*/lib')]
  abort "Missing #{name} checkout" if paths.empty?
  $LOAD_PATH.unshift(*paths)
end

require 'circt/examples'
require 'circt/sim/ruby'

# Eagerly load all handwritten hardware, including reusable modules outside
# the five board tops. Host wrappers like Harness are not hardware generators.
examples = CIRCT::Examples
[examples::CPU8, examples::MOS6502, examples::Apple2, examples::GameBoy, examples::RISCV]
Dir[File.join(packages, 'circt-rb-examples/gems/*/lib/circt/examples/*/hdl/**/*.rb')].sort.each do |file|
  require file unless file.end_with?('harness.rb')
end

dir = File.expand_path(ARGV.fetch(0))
FileUtils.mkdir_p(dir)
prefixes = %w[RHDL::HDL::CPU:: RHDL::Examples::MOS6502:: RHDL::Examples::Apple2::
              RHDL::Examples::GameBoy:: RHDL::Examples::RISCV::]
classes = ObjectSpace.each_object(Class).select do |klass|
  klass.name&.start_with?(*prefixes) && klass < CIRCT::Component
end.sort_by(&:name)

def capture(klass, dir, suffix: '', **parameters)
  meta = {}
  graph = klass.elaborate(**parameters).native_graph do |name, definition|
    meta[name] = {name: definition.name, klass: definition.klass.name, params: definition.params}
  end
  key = graph.fetch(:top) + suffix
  file = File.join(dir, "#{key}.json")
  raise "Duplicate hardware definition #{key}" if File.exist?(file)
  File.write(file, JSON.generate({graph: graph, data: meta, parameters: parameters}))
end

hardware, software = classes.partition { |klass| !klass.simulation_only? }
hardware.each { |klass| capture(klass, dir) }
capture(examples::CPU8::Accumulator, dir, suffix: '_w5', width: 5)
capture(examples::Apple2::RAM, dir, suffix: '_small', addr_width: 10, data_width: 4, depth: 1024)
capture(examples::Apple2::DualPortRAM, dir, suffix: '_small', addr_width: 10, data_width: 4, depth: 1024)
capture(examples::GameBoy::ChannelSquare, dir, suffix: '_sweep', has_sweep: true)
capture(examples::GameBoy::Video, dir, suffix: '_cold', reset_lcdc: 0)
capture(examples::RISCV::RegisterFile, dir, suffix: '_forward', forwarding: true)
router = File.join(dir, 'router')
FileUtils.mkdir_p(router)
[[3, 2, 3, false], [2, 3, 1, false], [2, 3, 4, true], [1, 1, 1, true]].each do |inputs, outputs, depth, sync|
  graph = examples::PacketRouter.elaborate(inputs: inputs, outputs: outputs, depth: depth, width: 12, sync: sync).native_graph
  File.write(File.join(router, "#{inputs}-#{outputs}-#{depth}.json"), JSON.generate(graph))
end
puts "Captured #{hardware.size} hardware generators and six parameter overrides"
puts "Host-only wrappers and peripherals: #{software.map(&:name).join(', ')}"
