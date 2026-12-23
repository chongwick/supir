def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
v1 = nil
class Point
end
v19 = ->(*) do
    v20 = __copy(4)
    v20 = (v20.to_s + 5.to_s)
    v28 = nil
    v18 = __copy(v28)
    def area(w:, h: 2)
        v28 = w
        v30 = h
        return 5
    end
    v35 = area(w: 3, h: 4)
    v25 = (v35.respond_to?(:call) ? v35.call() : nil)
    puts(v25, 1, v18)
    v26 = nil
    return v26
end
Object.define_method(:f_2) do |*|
    v3 = ->() do
        return 2
    end
    return
    v1 = 5
    v20 = __copy(4)
    v20 = (v20.to_s + 5.to_s)
    return v20
end
v1 = 0
v8 = f_2()
puts(v1)
