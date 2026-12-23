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
v1 = Float::NAN
while true
    v53 = (0 ** 3)
    if __php_true(v53)
        break
    end
    v4 = (v1 >> 6 rescue __js_op(:>>, v1, 6))
    break unless v4
    v43 = 0
    v56 = v43
    v43 = (v43 + 1 rescue __num(v43) + 1)
    v5 = v56
    v56 = (v56 + 1 rescue __num(v56) + 1)
    v6 = 0
    while true
        v23 = 0
        while (v23 < 6 rescue __php_op(:<, v23, 6))
            puts(v23)
            v23 = (3 + 2)
        end
        v59 = true
        v20 = v59
        v59 = (v59 - 1 rescue __num(v59) - 1)
        v30 = 0
        v36 = v30
        v30 = (v30 + 1 rescue __num(v30) + 1)
        v35 = v36
        v9 = (v20 < v35 rescue __js_op(:<, v20, v35))
        break unless v9
        if __php_true(2)
            nxt_2 = true
            break
        else
            v46 = (v43 < 4 rescue __js_op(:<, v43, 4))
            v16 = (v46 > 3 rescue __js_op(:>, v46, 3))
            if v16
                brk_2 = true
                break
            end
            while true
                v33 = (v23 < 10 rescue __js_op(:<, v23, 10))
                break unless v33
                v71 = v9.each() do |v64|
                    v66 = (1 == 2)
                    if v66
                        next v5
                    end
                    v59 = (v59 + v64)
                end
                v29 = 0
                v29 = (v29 + v71 rescue __js_op(:+, v29, v71))
            end
        end
        v6 = (v6 + 1 rescue __num(v6) + 1)
    end
    if brk_2
        brk_2 = false
        break
    end
    if nxt_2
        nxt_2 = false
        next
    end
    v20 = v59
    v59 = (v59 - 1 rescue __num(v59) - 1)
end
puts(v1, v6)
