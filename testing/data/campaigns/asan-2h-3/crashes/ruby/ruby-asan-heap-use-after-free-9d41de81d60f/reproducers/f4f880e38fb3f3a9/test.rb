class Base
    def foo(a:, b:, c:)
        v4 = a
        v5 = b
        v6 = c
        return v4
    end
end
class Sub < Base
    def foo(a:, b:, c:)
        v9 = a
        v10 = b
        v11 = c
        v12 = super(a: v9, b: v10, c: v11)
        return v12
    end
end
v15 = 4.times()
v29 = v15.map() do
    v27 = Ractor.new() do
        v18 = Sub.new()
        v25 = 100000.times() do
            v24 = v18.foo(a: 2147483647, b: 2, c: 3)
        end
        next v25
    end
    next v27
end
v34 = v29.each() do |v31|
    v32 = v31.join()
    next v32
end
v35 = :ok
