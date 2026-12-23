class C
  def initialize freeze
    @a = 1
    @b = :sym
    @c = 'frozen_str'
    @c.freeze if freeze
    @d = true
  end
end

def check obj1
  obj2 = Ractor.new obj1 do |obj|
    obj
  end.value

  obj1.object_id == obj2.object_id
end

results = []
results << check(C.new(true))         # false
results << check(C.new(true).freeze)  # true
results << check(C.new(false).freeze) # false
