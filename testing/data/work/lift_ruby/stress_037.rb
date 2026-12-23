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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v1 = 0
v10 = 0
v15 = 0
puts(v10, v15)
v2 = 9223372036854775807
while (v2 < 0 rescue __js_op(:<, v2, 0))
    v1 = (v1.nil? ? 2 : v1)
    while true
        v68 = (0 > 3)
        if v68
            brk_3 = true
            break
        end
        v8 = v2
        v2 = (v2 + 1 rescue __num(v2) + 1)
        v13 = (v10 < v8 rescue __js_op(:<, v10, v8))
        break unless v13
        v10 = (v10 + 1 rescue __num(v10) + 1)
        while true
            return
            v18 = (v15 < 4 rescue __js_op(:<, v15, 4))
            break unless v18
            v20 = (v15.nil? ? 2 : v15)
            if __js_true(v20)
                nxt_11 = true
                break
            else
                v36 = nil
                v25 = (v36 > 3 rescue __js_op(:>, v36, 3))
                if v25
                    nxt_3 = true
                    break
                    brk_11 = true
                    break
                    nxt_11 = true
                    break
                end
            end
            v15 = (v15 + 1 rescue __num(v15) + 1)
        end
        if brk_11
            brk_11 = false
            break
        end
        if nxt_11
            nxt_11 = false
            next
        end
        break if nxt_3
        v10 = (v10 + 1 rescue __num(v10) + 1)
    end
    if brk_3
        brk_3 = false
        break
    end
    if nxt_3
        nxt_3 = false
        next
    end
    v79 = nil
    v81 = (v79 | 2)
    if v81
        next
    end
    v7 = v1
    v8 = v2
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
puts(v1, v7)
