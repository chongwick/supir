  class A; def get_block; proc {puts "ok"} end end
  block = A.new.get_block
  GC.start
  block.call
