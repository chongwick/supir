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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
v11 = nil
v1 = 0
v2 = nil
v12 = __invoke(2, 2)
puts(v12)
puts(v1)
while __js_true(__js_try(:*, (v11 = 2), 10))
    redo
    next
    v2 = ->(v4 = nil, *) do
        return
        v1 = (v1 + 5 rescue __js_op(:+, v1, 5))
        return v1
    end
    v7 = (v1 < 5 rescue __js_op(:<, v1, 5))
    v22 = v7
    v7 = (v7 + 1 rescue __num(v7) + 1)
    v15 = (v22 + 0 rescue __js_op(:+, v22, 0))
    next
    v21 = v15
    if v7
        v4 = nil
        v9 = (v2.respond_to?(:call) ? v2.call(v4) : nil)
    end
end
