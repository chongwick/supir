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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v22 = nil
v44 = nil
v4 = nil
v1 = 0
while (v4 = (v1 < 6 rescue __js_op(:<, v1, 6)))
    while __js_try(:<, (v44 = 0), 10)
        puts(nil, 4, nil)
        v62 = nil
        v43 = 0
        v43 = (v43 + v62 rescue __js_op(:+, v43, v62))
        v49 = v43
        v44 = (v44 - 1 rescue __num(v44) - 1)
    end
    v1 = (v1 + 1 rescue __num(v1) + 1)
    v6 = 0
    v24 = ""
    v24 = (v24 + 1 rescue __num(v24) + 1)
    while true
        v37 = (0 <= 3)
        if v37
            brk_2 = true
            break
            while __js_try(:<, (v22 = 0), v24)
                v22 = (v22 + 1 rescue __num(v22) + 1)
                v27 = 0
                while v4
                    v32 = (v27 == 2)
                    if v32
                        nxt_23 = true
                        break
                        v16 = (v1 > (-0.0) rescue __js_op(:>, v1, (-0.0)))
                        if v16
                            brk_23 = true
                            break
                        end
                    else
                    end
                    v27 = (v27 + 1 rescue __num(v27) + 1)
                end
                if brk_23
                    brk_23 = false
                    break
                end
                if nxt_23
                    nxt_23 = false
                    next
                end
                v22 += 1
            end
        end
        v9 = (v6 < 4 rescue __js_op(:<, v6, 4))
        break unless v9
        v11 = (v6 < 2 rescue __js_op(:<, v6, 2))
        if v11
            nxt_2 = true
            break
        end
        v6 = (v6 + 1 rescue __num(v6) + 1)
    end
    if brk_2
        brk_2 = false
        break
    end
    if nxt_2
        nxt_2 = false
        next
    end
end
puts(0, v27)
v42 = nil
puts(v1, v42)
