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
v29 = nil
v23 = nil
v3 = nil
v1 = 0
while true
    while __js_true((v29 = __js_try(:+, (v23 = 0), (v3 = 6))))
        v35 = v29
        puts(v23, v35)
        v37 = nil
        if __js_true(v37)
            v33 = (0 < 10)
            v16 = (10 > v33 rescue __js_op(:>, 10, v33))
            if v16
                while true
                    v23 = 0
                    while v16
                        puts(v23)
                        v23 = (v23 + 2 rescue __php_op(:+, v23, 2))
                        redo
                    end
                    break unless v33
                    v29 = (v23 + v3 rescue __js_op(:+, v23, v3))
                    v30 = 0
                    v30 = (v30 + 1 rescue __num(v30) + 1)
                end
                brk_2 = true
                break
            end
            nxt_2 = true
            break
        else
        end
        v32 = 10
        v32 = (v32 + 1 rescue __num(v32) + 1)
    end
    if brk_2
        brk_2 = false
        break
    end
    if nxt_2
        nxt_2 = false
        next
    end
    next
    v6 = 0
    puts(v35, v6)
    v21 = nil
    v5 = v21
    v21 = (v21 + 1 rescue __num(v21) + 1)
    v4 = (v5 >> v3 rescue __js_op(:>>, v5, v3))
    break unless __js_true(v4)
    v1 = (v1 + 1 rescue __num(v1) + 1)
end
puts(v35, v6)
v21 = nil
