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
v1 = 0
v2 = nil
puts(6)
v15 = 0
v34 = v15
v15 = (v15 + 1 rescue __num(v15) + 1)
puts(v34)
v2 = ->(v4 = nil, *) do
    v7 = nil
    v22 = nil
    v12 = v2.call(v1)
    v9 = (v12.respond_to?(:call) ? v12.call(v12) : nil)
    v1 = (v2 + v9 rescue __js_op(:+, v2, v9))
    v30 = (v15 > v4 rescue __js_op(:>, v15, v4))
    if v30
        return
        v20 = 0
        puts(2, v20)
        v35 = nil
        v25 = (4 == v35)
        if v25
            return
        end
        while __js_try(:<, (v22 = 4), v22)
            v15 = (v15 + 1 rescue __num(v15) + 1)
            while (v7 = (v20 < 5 rescue __js_op(:<, v20, 5)))
                v20 = (v20 + 1 rescue __num(v20) + 1)
            end
            v34 = v15
            v15 = (v15 + 1 rescue __num(v15) + 1)
        end
    end
    v7 = (v20 < 5 rescue __js_op(:<, v20, 5))
    if v7
    end
    return v20
end
