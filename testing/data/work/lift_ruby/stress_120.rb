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
v21 = nil
v20 = nil
v4 = [1, 2, 3]
v5 = nil
while true
    v5 = v4.shift()
    v18 = 0
    v31 = v18
    v18 = (v18 + 1 rescue __num(v18) + 1)
    v8 = v31
    while true
        while (v21 = __js_try(:<, (v20 = 4), v5))
            break
            if v21
                nxt_14 = true
                break
            else
            end
            if v8
                v8 = (3 < 3)
            end
        end
        if nxt_14
            nxt_14 = false
            next
        end
        v16 = (v31 > 6 rescue __js_op(:>, v31, 6))
        break unless v16
        v28 = (0 - 3)
        if __js_true(v28)
            brk_6 = true
            break
        end
        v20 = (v20 + 1 rescue __num(v20) + 1)
        v13 = 0
        v13 = (v13 - 1 rescue __num(v13) - 1)
    end
    if brk_6
        brk_6 = false
        break
    end
    break unless v5
    puts(3)
end
