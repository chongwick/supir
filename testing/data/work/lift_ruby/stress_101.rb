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
v24 = nil
v22 = nil
v3 = 0
while true
    while __js_try(:<, (v22 = 0), (v24 = 6))
        v26 = v22
        v22 = (v22 + 1 rescue __num(v22) + 1)
        v27 = 0
        while true
            nxt_2 = true
            break
            break unless __php_true(3)
            v32 = (v27 == 2)
            if v32
                nxt_23 = true
                break
            else
                v73 = (3 == 4)
                v37 = (v22 != v73)
                if v37
                    return
                    if __js_true(v24)
                        next
                    end
                    brk_23 = true
                    break
                end
            end
            v27 = (v27 - 1 rescue __num(v27) - 1)
        end
        if brk_23
            brk_23 = false
            break
        end
        break if nxt_2
        if nxt_23
            nxt_23 = false
            next
        end
        v41 = v22
        v22 = (v22 + 1 rescue __num(v22) + 1)
    end
    if nxt_2
        nxt_2 = false
        next
    end
    v46 = (1..4)
    v31 = 2
    v76 = v31
    v31 += 1
    v55 = v46.each(&v76)
    v13 = 0
    v13 = (v13 + v55 rescue __js_op(:+, v13, v55))
    v19 = v13
    v5 = (!!__js_true(v19) ^ !!__js_true(v26))
    break unless v5
    while true
    redo
    v1 = (v41 + v3 rescue __php_op(:+, v41, v3))
    break
    end
    (v3 = (v3 - 1 rescue __num(v3) - 1))
end
v1 = 0
puts(v1)
