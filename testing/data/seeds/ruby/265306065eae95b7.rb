    object = Object.new
    array = [object, object]
    object.define_singleton_method(:>){|_| array.freeze; true}
    object.define_singleton_method(:<=>){|o| object}
    assert_raise(FrozenError) do
      array.sort!
    end
