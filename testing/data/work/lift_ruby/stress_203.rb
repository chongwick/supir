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
while true
    v64 = 0
    while __js_true((v64 ^ 20 rescue __js_op(:^, v64, 20)))
        while true
        v25 = (1..4)
        v34 = v25.each() do |v27|
            v29 = (v27.nil? ? 2 : v27)
            if v29
                next 0
            end
            v22 = 0
            v22 = (v22 + v27)
        end
        if __js_true(v34)
            break
        end
        v62 = 0
        v62 = (v62 >> v64 rescue __js_op(:>>, v62, v64))
        break
        end
        (v64 = (v64 + 1 rescue __num(v64) + 1))
    end
    v4 = (v1 < 6 rescue __js_op(:<, v1, 6))
    break unless v4
    v1 = (v1 + 1 rescue __num(v1) + 1)
    v6 = 0
    while true
        v49 = /^a.*z$/m
        puts(v49)
        v50 = nil
        v16 = (v1 != v50)
        if v16
            brk_2 = true
            break
        end
        v9 = (v6 >= 4 rescue __js_op(:>=, v6, 4))
        break unless v9
        v11 = (v6 == 2)
        if v11
            nxt_2 = true
            break
        else
        end
        v51 = "a"
        v51 = (v51 + 1 rescue __num(v51) + 1)
    end
    if brk_2
        brk_2 = false
        break
    end
    if nxt_2
        nxt_2 = false
        next
    end
    v1 = (v1 + 1 rescue __num(v1) + 1)
end
puts(v1, v6)
