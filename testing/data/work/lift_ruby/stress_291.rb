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
puts(Float::EPSILON)
while true
    puts(Float::MAX)
    next
    v13 = ("" < 6 rescue __js_op(:<, "", 6))
    break unless v13
    v14 = v10
    v10 = (v10 + 1 rescue __num(v10) + 1)
    v15 = 0
    while true
        puts("a")
        v49 = nil
        break unless __js_true(v49)
        if __js_true((-0.0))
            def gen_58(*)
                v60 = nil
                v62 = nil
                v65 = nil
            end
            nxt_11 = true
            break
        else
        end
        v62 = nil
        v62 = (v62 + 1 rescue __num(v62) + 1)
    end
    if nxt_11
        nxt_11 = false
        next
    end
    puts(v13)
    v85 = nil
    v85 = (v85 + 1 rescue __num(v85) + 1)
end
puts(v10, v15)
v2 = 0
while true
    v60 = nil
    if __js_true(v60)
        break
        break
    end
    if "b"
        next
    end
    sw_45 = case "b"
    when "a" then 0
    else 1
    end
    while true
        if sw_45 <= 0
            brk_3 = true
            break
            puts("a")
            v49 = nil
        end
        break
    end
    if brk_3
        brk_3 = false
        break
    end
    v68 = nil
    puts(v68)
    v69 = nil
    break unless __js_true(v69)
    v8 = v2
    v2 += 1
    v34 = (1..v8)
    v5 = (v2 < 10 rescue __js_op(:<, v2, 10))
    v43 = v34.each(&v5)
    v18 = (false < v14 rescue __js_op(:<, false, v14))
    v1 = (v18 >> v43)
    v7 = 1208925819614629174706176
end
puts(3, [])
