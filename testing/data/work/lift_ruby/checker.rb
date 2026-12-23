
bad = 0
ARGV.each do |path|
  begin
    RubyVM::InstructionSequence.compile_file(path)
  rescue SyntaxError => error
    bad += 1
    puts "#{path}: #{error.message}"
  end
end
puts "checked #{ARGV.size} bad #{bad}"
