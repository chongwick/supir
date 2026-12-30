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
v1 = 0
v2 = 0
while true
    puts(1)
    v30 = nil
    v13 = [10, v30, 30]
    v29 = v13[1]
    v8 = v29
    v29 = (v29 + 1 rescue __num(v29) + 1)
    v5 = (v8 < 2 rescue __js_op(:<, v8, 2))
    break unless v5
    v22 = (0 < 5)
    v1 = (v22 + v2 rescue __php_op(:+, v22, v2))
    while __python_true(2)
        redo
        v21 = 5
        v21 += 1
    end
    v7 = v1
    v32 = [v7, 40]
    puts(v32)
    v33 = nil
    v24 = (v33 == v1)
    if v24
        next
        break
    end
end
puts(1)
v30 = nil
puts(v1, v30)
