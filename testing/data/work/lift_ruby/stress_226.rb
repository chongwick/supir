def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
class Base_15
    def initialize(*)
    end
end
v1 = 0
v2 = nil
return
v2 = ->(*, &v4) do
    v1 = (v1 + v4)
    return
    v7 = (v1 <=> 5)
    if __js_true(v7)
        v9 = (v2.respond_to?(:call) ? v2.call(v4) : nil)
        return
    end
    return v1
    return
end
v12 = v2.call(2)
puts(v12)
puts(v1)
