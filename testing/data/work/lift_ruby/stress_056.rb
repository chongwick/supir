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
v12 = nil
v31 = nil
v1 = Float::NAN
while true
    v46 = ("A" * 65536)
    while __js_true((v31 = 0))
        while true
        brk_3 = true
        break
        v13 = (4 < v31)
        v44 = (v13 + 20 rescue __js_op(:+, v13, 20))
        if 1
            return
            v18 = (2 < v31 rescue __js_op(:<, 2, v31))
            v49 = v18
            v18 = (v18 + 1 rescue __num(v18) + 1)
            break
        end
        while true
            v10 = 0
            v10 = (v10 - 1 rescue __num(v10) - 1)
            v29 = v10
            v14 = v10
            v10 = (v10 + 1 rescue __num(v10) + 1)
            v25 = (v29 > v14 rescue __js_op(:>, v29, v14))
            if v25
                brk_45 = true
                break
            end
            break unless v13
            v15 = 0
            while __js_true((v12 = 6))
                if 0
                    nxt_11 = true
                    break
                else
                end
                v12 = (v12 + 1 rescue __num(v12) + 1)
            end
            if nxt_11
                nxt_11 = false
                next
            end
        end
        break if brk_45
        break
        end
        break if brk_3
        if brk_45
            brk_45 = false
            break
        end
        v18 = (2 < v31 rescue __js_op(:<, 2, v31))
        v49 = v18
        v18 = (v18 + 1 rescue __num(v18) + 1)
    end
    if brk_3
        brk_3 = false
        break
    end
    v12 = 6
    v8 = v12
    v12 = (v12 + 1 rescue __num(v12) + 1)
    break unless __js_true(v8)
    v2 = 0
    v43 = v14.each(&v2)
    v1 = (v1 + v43 rescue __js_op(:+, v1, v43))
    v7 = v1
    v20 = (v15 == 2)
    v51 = (v46 % v20)
    if __js_true(v51)
        next
    end
end
v10 = 0
v18 = (2 < v31 rescue __js_op(:<, 2, v31))
puts(v10, v18)
v2 = 0
v13 = (4 < v31)
puts(v1, v13)
