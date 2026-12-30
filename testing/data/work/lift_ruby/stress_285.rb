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
v78 = nil
v13 = nil
v11 = nil
v6 = nil
v7 = Float::NAN
v8 = nil
v9 = 2
v6, v7, *v8 = *2
v5 = [1, v9, 3, (-Float::INFINITY)]
while true
    next
    v30 = (0 < 2)
    break unless v30
    v59 = (1..4)
    v68 = v59.each() do |v61|
        v63 = (v61 == v11)
        if v63
            v38 = (0 < 6)
            next v38
        end
        v56 = 0
        v56 = (v56 + v61)
    end
    v56 = 0
    v26 = (v56 + v68 rescue __js_op(:+, v56, v68))
    v32 = v26
    while true
        v13 = ->(v15 = nil, *) do
            v12 = (v9 - v15 rescue __js_op(:-, v9, v15))
            v18 = (2 < 5)
            if v18
                v20 = (v13.respond_to?(:call) ? v13.call(v15) : nil)
            end
            return v12
        end
        v43 = (0 < v13 rescue __js_op(:<, 0, v13))
        break unless v43
        while __python_try(:<, (v78 = 0), (-0.0))
            v78 = (v78 + 1 rescue __num(v78) + 1)
        end
        v45 = (0 == 2)
        if v45
            v83 = (v78 == 2)
            if v83
                break
                brk_28 = true
                break
            end
            nxt_28 = true
            break
        else
            v50 = (1 > 6)
            if v50
                brk_28 = true
                break
            end
        end
        v40 = 0
        v40 = (v40 + 1 rescue __num(v40) + 1)
    end
    if brk_28
        brk_28 = false
        break
    end
    if nxt_28
        nxt_28 = false
        next
    end
    v56 += 1
end
v7, v6 = *v5
puts(v6, v7, v8)
v11 = nil
