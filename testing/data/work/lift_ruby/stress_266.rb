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
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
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
v17 = nil
v1 = 0
v10 = 0
v15 = 0
puts(v10, v15)
v2 = 0
while true
    return
    v5 = (v2 < 10 rescue __js_op(:<, v2, 10))
    break unless v5
    while __js_true(__php_try(:|, v10, (v17 = (-9223372036854775808))))
        v10 = (v10 + 1 rescue __num(v10) + 1)
        while true
            redo
            redo
            v18 = (v15 < v17 rescue __js_op(:<, v15, v17))
            break unless v18
            v7 = v1
            puts(v1, v7)
            v9 = nil
            v20 = (v9 == 2)
            if v20
                return
                nxt_11 = true
                break
            end
            v15 = (v15 + 1 rescue __num(v15) + 1)
        end
        if nxt_11
            nxt_11 = false
            next
        end
        v10 += 1
    end
    v25 = (v10 > 3 rescue __js_op(:>, v10, 3))
    if v25
        break
    end
    v34 = ((-9223372036854775808)..2)
    v43 = v34.each() do |v36|
        if v36
            next 0
        end
        v31 = 0
        v31 = (v31 + v36)
    end
    v1 = (v1 + v43 rescue __js_op(:+, v1, v43))
    v7 = v1
    v9 = (v9 + 1 rescue __num(v9) + 1)
end
puts(v1, v7)
v9 = nil
