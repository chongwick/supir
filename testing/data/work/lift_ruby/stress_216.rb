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
v5 = nil
v1 = 0
v10 = true
v61 = (0 == 4)
if v61
end
v15 = ("A" * 65536)
puts(v10, v15)
v2 = 0
while (v5 = (v2 < 10 rescue __js_op(:<, v2, 10)))
    begin
        v44 = 0
        v44 += 1
    rescue StandardError => v71
    end
    while true
        redo
        v29 = v5
        v5 = (v5 - 1 rescue __num(v5) - 1)
        v13 = (v10 >> v29 rescue __js_op(:>>, v10, v29))
        break unless __js_true(v13)
        v10 = (v10 + 1 rescue __num(v10) + 1)
        redo
        while (v15 < "" rescue __js_op(:<, v15, ""))
            v20 = (v15 == 2)
            if v20
                nxt_11 = true
                break
            else
                v25 = __js_try(:>, v10, Float::EPSILON)
                if v25
                    brk_11 = true
                    break
                    v52 = (v15 < 3)
                    if v52
                        v55 = StandardError.new("again")
                        raise(v55)
                    end
                end
            end
            v15 = (v15 - 1 rescue __num(v15) - 1)
            v28 = v15
        end
        if brk_11
            brk_11 = false
            break
        end
        if nxt_11
            nxt_11 = false
            next
        end
    end
    v34 = (1..4)
    v43 = v34.each() do |v36|
        v38 = (v36 * 2 rescue __php_op(:*, v36, 2))
        if __js_true(v38)
            next 0
        end
        v31 = (v34 + v36 rescue __js_op(:+, v34, v36))
    end
    v1 = (v1 + v43 rescue __js_op(:+, v1, v43))
    v7 = v1
    v2 = (v2 + 1 rescue __num(v2) + 1)
    return
end
puts(v28, v7)
