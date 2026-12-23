def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __coalesce(left, right)
    left.nil? ? right : left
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
while true
    v25 = __coalesce(0, 3)
    if __js_true(v25)
        next
        break
    end
    v2 = 0
    v5 = (v2 < 0 rescue __js_op(:<, v2, 0))
    break unless v5
    while true
        v15 = 0
        v28 = v15
        v15 = (v15 + 1 rescue __num(v15) + 1)
        v20 = (0 ** v28 rescue __js_op(:**, 0, v28))
        break unless __js_true(v20)
        if __js_true(v20)
            nxt_3 = true
            break
        else
        end
    end
    if nxt_3
        nxt_3 = false
        next
    end
    v1 = 0
    puts(v1, v1)
    v30 = nil
    v1 = (v1 + v30 rescue __js_op(:+, v1, v30))
    v7 = v1
    v19 = 2
    v14 = v19
    v19 = (v19 + 1 rescue __num(v19) + 1)
    v14 = (v14 + 1 rescue __num(v14) + 1)
end
v1 = 0
v2 = 0
v12 = 6
v29 = v12
v12 = (v12 + 1 rescue __num(v12) + 1)
puts(v29, 3)
