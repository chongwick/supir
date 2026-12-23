  class C
    define_method(:xyz) do |o, k, &block|
      block.call(o, k)
    end
  end
  C.new.xyz("o","k") {|o, k| o+k}
