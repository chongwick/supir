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
v22 = nil
v5 = 3.shift()
v8 = v5
v16 = (6 < 3)
v28 = (0 > 3)
v4 = [v8, v16, v28]
v5 = nil
v21 = (v5 < v5 rescue __js_op(:<, v5, v5))
if v21
    while true
        break
        v5 = 3.shift()
        v8 = v5
        while true
            while __js_true((v22 = 2))
                if __js_true(0)
                    nxt_14 = true
                    break
                    puts(v22)
                    v12 = nil
                    v23 = (v12 == v22)
                    if v23
                        brk_14 = true
                        break
                        brk_14 = true
                        break
                    end
                end
                return
                v23 = (v12 == v22)
                v23 = (v23 + 1 rescue __num(v23) + 1)
            end
            if brk_14
                brk_14 = false
                break
            end
            if nxt_14
                nxt_14 = false
                next
            end
            break unless v16
            puts(3, v4)
            v33 = nil
            v33 = (v33 + 1 rescue __num(v33) + 1)
            v18 = 0
            v4 = (v4 - 1 rescue __num(v4) - 1)
        end
        break unless 6
        next
        puts(2)
        v12 = nil
    end
    v8 = (2 + 1)
end
