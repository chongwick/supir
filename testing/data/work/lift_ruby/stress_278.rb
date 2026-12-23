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
v2 = nil
v1 = 0
v10 = 0
while true
    puts("none")
    next
    redo
    v15 = 0
    v20 = (v15 == 2)
    break unless v20
    v36 = nil
    if __js_true(v36)
        redo
        break
    end
    v14 = v10
    v10 += 1
    while true
        return
        while __php_try(:<, (v2 = 0), 10)
            v1 = (v1.nil? ? 3 : v1)
            v7 = 3
            v2 = (v2 + 1 rescue __num(v2) + 1)
        end
        break unless __js_true(3)
        if v20
            nxt_11 = true
            break
        end
        v15 = (v15 + 1 rescue __num(v15) + 1)
    end
    if nxt_11
        nxt_11 = false
        next
    end
    v10 = (v10 + 1 rescue __num(v10) + 1)
end
puts(v10, v15)
v2 = 0
puts(v1, v7)
