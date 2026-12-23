v1 = 0
Object.define_method(:f_2) do |*|
    v3 = ->(*) do
        return v1
        return
    end
    v1 = 5
    return v1
end
v8 = f_2()
v21 = StandardError.new("again")
puts(v21)
