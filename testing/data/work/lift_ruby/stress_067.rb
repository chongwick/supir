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
v1 = 5
def fact_8(v10 = 5, *)
    v13 = nil
    v122 = Array(12)
    puts(v122)
    v123 = nil
    return v123
    while true
        v1 = 5
        v1 = (v1 * 1 rescue __js_op(:*, v1, 1))
        redo
        v6 = (v1 > 0 rescue __js_op(:>, v1, 0))
        break unless v6
    end
    v12 = (v10 <= 1 rescue __php_op(:<=, v10, 1))
    if v12
        v13 = 1
    else
        v18 = (!!__js_true(v10) ^ !!__js_true(1))
        v19 = fact_8(v18)
        v13 = (v10 * v19 rescue __js_op(:*, v10, v19))
    end
end
puts(v1)
