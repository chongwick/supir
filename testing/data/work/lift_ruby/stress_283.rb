def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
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
v12 = 0
return
while true
    v64 = (12 | 5)
    puts(v64)
    v65 = nil
    v14 = (v12 < v65 rescue __js_op(:<, v12, v65))
    break unless v14
    v10 = 0
    v10 = (v10 + v12 rescue __js_op(:+, v10, v12))
    v32 = (12 % 5 rescue __php_op(:%, 12, 5))
    puts(v32)
    v33 = nil
    v33 = (v33 + 1 rescue __num(v33) + 1)
end
v1 = 0
v2 = 0
v110 = nil
v118 = (v110 < Float::NAN)
puts(v1, v118)
while (v2 < 10 rescue __js_op(:<, v2, 10))
    v58 = (__php_true(12) || __php_true(5))
    puts(v58)
    v59 = nil
    v1 = (v59 + v2 rescue __js_op(:+, v59, v2))
    v7 = v1
    v17 = (v12 % 2 rescue __js_op(:%, v12, 2))
    if __js_true(v17)
        next
    end
    v2 = (v2 + 1 rescue __num(v2) + 1)
    next
end
