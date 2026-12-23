  c = nil
  Module.new{|m| c = class m::C; name; end}
  c
