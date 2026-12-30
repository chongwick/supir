v1 = 0
Object.define_method(:f_2) do |*|
    v3 = ->(*) do
        return v1
    end
    v1 = 5
    return nil
end
v8 = f_2()
puts(v1)
