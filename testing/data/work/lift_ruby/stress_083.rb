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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v29 = nil
v52 = nil
while ((v52 = 3) == 2)
    while __js_true(Float::EPSILON)
        puts(true)
        v54 = nil
        v6 = 0
        v6 = (v6 + 1 rescue __num(v6) + 1)
        v19 = v6
        v41 = v19
        v19 = (v19 + 1 rescue __num(v19) + 1)
        puts(v54, v41)
        v42 = nil
        v25 = (v42 / 6 rescue __js_op(:/, v42, 6))
        if __js_true(v25)
            nxt_2 = true
            break
            v1 = false
            puts(v1, v6)
            v21 = nil
            v16 = (v21 > true rescue __js_op(:>, v21, true))
            if v16
                brk_2 = true
                break
            end
            while true
                v27 = 0
                v40 = v27
                v27 = (v27 + 1 rescue __num(v27) + 1)
                break unless __js_true(v40)
                v22 = 0
                v22 = (v22 + 1 rescue __num(v22) + 1)
                while __js_try(:<, v27, (v29 = 4))
                    if __js_true(v41)
                        nxt_7 = true
                        break
                        nxt_23 = true
                        break
                        v46 = [1, 2, 3]
                        v47 = v46.shift()
                        v50 = v47
                        if v50
                            v9 = (v6 < 9223372036854775807 rescue __js_op(:<, v6, 9223372036854775807))
                            v50 = (v9 < v52)
                        end
                    else
                        v37 = (v6 > v29 rescue __js_op(:>, v6, v29))
                        if v37
                            brk_23 = true
                            break
                        end
                        return
                        return
                    end
                    return
                end
                if brk_23
                    brk_23 = false
                    break
                end
                if nxt_23
                    nxt_23 = false
                    next
                end
                break if nxt_7
            end
            if nxt_7
                nxt_7 = false
                next
            end
            nxt_2 = true
            break
        end
    end
    if brk_2
        brk_2 = false
        break
    end
    if nxt_2
        nxt_2 = false
        next
    end
    v20 = v1
    v1 = (v1 + 1 rescue __num(v1) + 1)
    v20 = (v20 + 1 rescue __num(v20) + 1)
    v6 = 0
end
v1 = false
puts(v1, v6)
v21 = nil
