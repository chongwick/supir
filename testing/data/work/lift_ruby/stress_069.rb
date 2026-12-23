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
v1 = 0
Object.define_method(:f_2) do |*|
    v3 = ->(*) do
        return v1
    end
    v1 = 5
    v42 = 0
    while __js_try(:<, v42, Float::INFINITY)
        while true
        while __js_true(method(:f_2))
            v15 = 0
            v15 = (v15 + 1 rescue __num(v15) + 1)
            v25 = (0 > 6)
            if v25
                break
                brk_41 = true
                break
            end
        end
        break if brk_41
        v47 = (v42 % 2 rescue __js_op(:%, v42, 2))
        if __js_true(v47)
            break
        end
        v40 = 0
        v40 = (v40 + v42 rescue __js_op(:+, v40, v42))
        break
        end
        if brk_41
            brk_41 = false
            break
        end
        v42 = (v42 + 1 rescue __num(v42) + 1)
        while __js_true(0)
            return
            v10 = 0
            v14 = v10
            v10 = (v10 + 1 rescue __num(v10) + 1)
            v15 = 0
            v20 = (v14 == 2)
            if v20
                nxt_41 = true
                break
            end
            v29 = v47
            v47 = (v47 + 1 rescue __num(v47) + 1)
        end
        if nxt_41
            nxt_41 = false
            next
        end
    end
    return v29
end
v8 = f_2()
puts(v1)
