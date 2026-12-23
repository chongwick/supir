def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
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
v14 = nil
v1 = 0
v13 = ("A" * 65536)
puts(v13)
v3 = 0
while true
    v16 = nil
    break unless __js_true(v16)
    while true
    redo
    v1 = (v1 + v3 rescue __js_op(:+, v1, v3))
    if __js_true(5)
        break
    end
    v14 = ->(v16 = nil, *) do
        v24 = v14.call(v6)
        v13 = (v13.to_s + v24.to_s)
        return v14
        return
    end
    if __js_true(v14)
        v21 = __invoke(2, v16)
    end
    break
    end
    return
    v6 = v1
    v1 = (v1 + 1 rescue __num(v1) + 1)
end
