  class C
    define_method(:xyz) do |*args, &block|
      block.call(*args)
    end
  end
  C.new.xyz("o","k") {|*args| args.join("")}
