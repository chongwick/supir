  ivars = 1024.times.map { |i| "@iv_#{i} = #{i}\n" }.join
  klass = Class.new
  klass.class_eval "def initialize() #{ivars} end"
  GC.stress = true
  klass.allocate
  GC.stress = false
