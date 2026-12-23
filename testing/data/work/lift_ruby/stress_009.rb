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
v2 = 0
while true
    next
    v9 = 0
    v15 = v9
    v9 += 1
    puts(v15)
    v7 = nil
    v35 = v7
    v7 = (v7 + 1 rescue __num(v7) + 1)
    v36 = v35
    v35 = (v35 + 1 rescue __num(v35) + 1)
    v4 = (v36 < 6 rescue __php_op(:<, v36, 6))
    break unless v4
    while true
    v43 = nil
    v45 = (v43 == 2)
    if v45
        while __js_true((-5))
            v17 = 0
            v17 = (v17 - 1 rescue __num(v17) - 1)
            v21 = v17
            v22 = 0
            while (v22 < 4 rescue __js_op(:<, v22, 4))
                puts(v17, v22)
                v37 = nil
                v27 = (v22 > v37 rescue __js_op(:>, v22, v37))
                if v27
                    nxt_18 = true
                    break
                else
                    v32 = (10 > 3)
                    if v32
                        brk_18 = true
                        break
                    end
                end
            end
            if brk_18
                brk_18 = false
                break
            end
            if nxt_18
                nxt_18 = false
                next
            end
        end
        break
        v53 = (v21 == 0)
        if v53
            v51 = 2
            v56 = "only here"
        end
        return
        break
    end
    break
    end
    v38 = false
    v12 = (v9 < v38 rescue __js_op(:<, v9, v38))
    v2 = (v12 + 2 rescue __php_op(:+, v12, 2))
end
