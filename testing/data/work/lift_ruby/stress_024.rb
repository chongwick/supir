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
v20 = nil
v14 = nil
v2 = nil
v6 = nil
v5 = [v6, 3, 3, 6]
v7 = nil
v8 = nil
v19 = 4
v6, v19, *v8 = *4
v17 = 0
v21 = 2
v21, v6 = *v17
if __js_true(3)
    while __js_try(:<, (v2 = 2), (v14 = 6))
        v12 = 0
        v12 = (v12 - 1 rescue __num(v12) - 1)
        while (v20 = (v17 < v21 rescue __js_op(:<, v17, v21)))
            v22 = (v17 ** v21 rescue __php_op(:**, v17, v21))
            if __js_true(v22)
                nxt_13 = true
                break
            else
            end
            v2 = (v2 - 1 rescue __num(v2) - 1)
        end
        if nxt_13
            nxt_13 = false
            next
        end
        v2 = (v2 + 1 rescue __num(v2) + 1)
    end
end
v20 = (v17 < v21 rescue __js_op(:<, v17, v21))
puts(v20, v7, v8)
