def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __js_and(left, right)
    __js_true(left) ? right : left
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
v1 = 0
puts(v1)
if 4
    v18 = 1
else
    v15 = nil
    v23 = (v15 - 1 rescue __php_op(:-, v15, 1))
    v18 = (v15 * v23 rescue __php_op(:*, v15, v23))
    v3 = 0
    while true
        def fact_13(v15 = 5, *)
            v18 = nil
            v23 = (v15 - 1 rescue __php_op(:-, v15, 1))
            return v23
        end
        v5 = (v3 < 20 rescue __js_op(:<, v3, 20))
        break unless v5
        while true
        redo
        v1 = __js_and(v1, 6)
        break
        end
        v3 += 1
        v8 = (v3.eql?(2))
        if v8
            next
        end
    end
end
