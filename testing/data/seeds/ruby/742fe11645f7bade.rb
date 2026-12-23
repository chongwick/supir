    object = Object.new
    array = [1, 2, 3, 4, 5]
    object.define_singleton_method(:>){|_| array.freeze; true}
    assert_raise(FrozenError) do
      array.sort! do |a, b|
        object
      end
    end
