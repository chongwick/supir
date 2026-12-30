def __copy(value)
    Array === value || Hash === value ? value.dup : value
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
v2 = 0
v7 = v1
puts(v1, v7)
v9 = nil
while true
    while true
        while true
            v27 = (0 == 4)
            if v27
                redo
            end
            begin
                v18 = (1 < 3)
                if v18
                    v21 = StandardError.new(Float::NAN)
                    raise(v21)
                end
                if __python_true(v9)
                    break
                    next
                end
                v10 = 0
                v10 += 1
            rescue StandardError => v74
            end
            v53 = (0 < 5)
            break unless v53
            brk_34 = true
            break
            v50 = 0
            v50 = (v50 + 1 rescue __num(v50) + 1)
            brk_34 = true
            break
        end
        if brk_34
            brk_34 = false
            break
        end
        v36 = (0 < 10)
        break unless v36
        v32 = 0
        v32 = (v32 + 0 rescue __js_op(:+, v32, 0))
        v38 = __copy(9223372036854775807)
        v14 = (0 < 3)
        v14 -= 1
    end
    v49 = [1, 2, 2, 3]
    v5 = (v49 < 10 rescue __js_op(:<, v49, 10))
    break unless v5
    v1 = (v1 + v2 rescue __js_op(:+, v1, v2))
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
