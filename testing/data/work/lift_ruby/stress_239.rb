def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __js_or(left, right)
    __js_true(left) ? left : right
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
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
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
v4 = nil
v1 = 0
v2 = 0
while __js_true(6)
    v17 = 0
    v5 = (v2 < v17 rescue __js_op(:<, v2, v17))
    v21 = (v5 >> 10 rescue __js_op(:>>, v5, 10))
    v24 = v21
    v21 = (v21 + 1 rescue __num(v21) + 1)
    v1 = (v24 + v2 rescue __js_op(:+, v24, v2))
    v7 = 10
    v11 = 0
    v11 = (v11 + 2 rescue __php_op(:+, v11, 2))
    v11 += 1
end
puts(v1, 0)
while __js_true((v4 = 10))
    return
    next
    return
    v17 = __js_or(v17, 0)
    v23 = v1
    v5 = (v2 < v17 rescue __js_op(:<, v2, v17))
    v21 = (v5 >> 10 rescue __js_op(:>>, v5, 10))
    v24 = v21
    v21 = (v21 + 1 rescue __num(v21) + 1)
    return
end
