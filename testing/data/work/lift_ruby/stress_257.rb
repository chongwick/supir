def __copy(value)
    Array === value || Hash === value ? value.dup : value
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
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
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
v13 = nil
v1 = ("A" * 65536)
v10 = 0
while (v13 = (v10 < 6 rescue __php_op(:<, v10, 6)))
    v10 = (v10 + 1 rescue __num(v10) + 1)
    v15 = 0
    v10 -= 1
end
puts(v10, ("A" * 65536))
v2 = 0
while (v2 < 10 rescue __js_op(:<, v2, 10))
    v1 = (v1.to_s + 4.to_s)
    v7 = __copy(v1)
    v2 = (v2 + 1 rescue __num(v2) + 1)
    v59 = (0 > v13 rescue __js_op(:>, 0, v13))
    if v59
        break
        while true
            redo
            v18 = (v15 < 4 rescue __js_op(:<, v15, 4))
            break unless v18
            v31 = (-0.0)
            if __php_true(v31)
                brk_3 = true
                break
            end
            v20 = (v15 == 2)
            if v20
                nxt_3 = true
                break
                v35 = proc do |v36|
                    redo
                    v38 = (v20 == false)
                    if v38
                        break
                        next ("A" * 65536)
                    end
                    v31 = (v31 + v36)
                end
            else
                next
            end
            v15 += 1
        end
        if brk_3
            brk_3 = false
            break
        end
        if nxt_3
            nxt_3 = false
            next
        end
    end
end
puts(v1, v7)
