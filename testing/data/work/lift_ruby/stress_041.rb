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
v7 = nil
v13 = nil
v24 = nil
v1 = 0
v10 = 0
while (v13 = __js_try(:<, v10, (v24 = 3)))
    v10 = (v10 + 1 rescue __num(v10) + 1)
    v15 = 0
    while (v15 < 4 rescue __js_op(:<, v15, 4))
        v44 = 4
        v52 = (v44 + v1 rescue __php_op(:+, v44, v1))
        v20 = (v15 <= v52 rescue __js_op(:<=, v15, v52))
        if v20
            nxt_11 = true
            break
        end
        v44 = 3
        v31 = 0
        v31 = (v31 + 1 rescue __num(v31) + 1)
    end
    if nxt_11
        nxt_11 = false
        next
    end
    v2 = 0
    v2 = (v2 + 1 rescue __num(v2) + 1)
    v8 = v2
    v29 = v8
    v8 = (v8 + 1 rescue __num(v8) + 1)
end
puts(v10, v15)
v2 = 0
while true
    v25 = (v10.to_s + v24.to_s)
    if __js_true(v25)
        break
    end
    break unless __js_true(1)
    v43 = 2.each() do |v36|
        if v7
            next 0
        end
        v31 = (v13 + 0)
    end
    v1 = (v1 + v43 rescue __js_op(:+, v1, v43))
    v7 = v1
    v2 = (v2 + 1 rescue __num(v2) + 1)
    v8 = v2
end
puts(v1, v7)
