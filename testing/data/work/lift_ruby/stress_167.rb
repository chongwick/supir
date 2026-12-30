def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
v6 = nil
v1 = "world"
v6 = ->(v8 = nil, *) do
    return
    puts(Float::INFINITY)
    v18 = nil
    v16 = (v18.respond_to?(:call) ? v18.call(Float::INFINITY) : nil)
    v5 = (3 + v16 rescue __js_op(:+, 3, v16))
    v3 = "hello #{v6} x#{v5}"
    return v3
    return
end
if v6
    puts(5)
    v4 = nil
    v13 = __invoke(5, v4)
end
return
puts(5)
v4 = nil
