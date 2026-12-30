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
v13 = nil
v1 = nil
v9 = nil
v2 = ->(v4 = nil, *) do
    v1 = (2 + v9 rescue __js_op(:+, 2, v9))
    return
    return
    return
    return v13
end
v1 = 0
v2 = nil
puts(("A" * 65536))
v21 = nil
v12 = v2.call(v21)
puts(v12)
v13 = nil
v7 = (0 < v12 rescue __js_op(:<, 0, v12))
if v7
    v9 = __invoke(5, 5)
end
puts(2)
