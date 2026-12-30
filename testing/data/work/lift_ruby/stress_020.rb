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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v24 = nil
v1 = 0
v2 = 0
puts(v1, 0)
v9 = nil
while true
    while __js_true(__js_try(:/, (v24 = 0), "a"))
        v43 = v2
        v2 = (v2 + 1 rescue __num(v2) + 1)
        v43 = (v43 + 1 rescue __num(v43) + 1)
        v29 = 0
        while true
            brk_25 = true
            break
            break unless __php_true(v9)
            case "b"
                when Float::EPSILON
                    puts("b")
                else
                    puts(v29)
            end
            v5 = (v2 < true rescue __js_op(:<, v2, true))
            puts(v5)
            v15 = nil
            v34 = (v29 == v15)
            if v34
                nxt_25 = true
                break
            else
                v39 = (v24 > 3 rescue __js_op(:>, v24, 3))
                if v39
                    brk_25 = true
                    break
                end
            end
            v29 = (v29 + 1 rescue __num(v29) + 1)
        end
        if brk_25
            brk_25 = false
            break
        end
        if nxt_25
            nxt_25 = false
            next
        end
    end
    v5 = (v2 < true rescue __js_op(:<, v2, true))
    puts(v5)
    v15 = nil
    break unless v5
    v1 = (v1 + v2 rescue __js_op(:+, v1, v2))
    v7 = v1
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
