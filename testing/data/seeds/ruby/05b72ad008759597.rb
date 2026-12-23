  pr = Proc.new { 1 }
  r1 = Ractor.new(&pr)
  r2 = Ractor.new(&pr)
  pr.instance_variable_set(:@foo, Object.new)
  [Ractor.shareable?(pr), pr.frozen?, r1.value, r2.value + 1]
