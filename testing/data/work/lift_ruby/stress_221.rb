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
v27 = nil
v24 = nil
v3 = nil
v49 = proc do |v50|
    return
    v105 = nil
    v102 = 0
    v102 = (v102.to_s + v105.to_s)
    v45 = (v102 | v50)
end
def fact_82(v84 = 5, *)
    v86 = []
    v85 = (v84 <= 4 rescue __php_op(:<=, v84, 4))
    if v85
        v86 = 1
    end
    return v86
end
v45 = 0
sw_2 = case v45
when (v3 = "a") then 0
when "b" then 1
else 2
end
while true
    if sw_2 <= 0
        puts("a")
    end
    if sw_2 <= 1
        puts("b")
        while (v27 = __js_try(:<, (v24 = 0), ""))
            redo
            v105 = nil
            v102 = 0
            v102 = (v102.to_s + v105.to_s)
            v102 = (v102 + 1 rescue __num(v102) + 1)
            v29 = 0
            while (v29 < 4 rescue __js_op(:<, v29, 4))
                v34 = (v29 == v3)
                if v34
                    nxt_25 = true
                    break
                else
                    v39 = (v24 > 3 rescue __js_op(:>, v24, 3))
                    if v39
                        brk_25 = true
                        break
                    end
                end
                v29 = (v29 + 1 rescue __num(v29) + 1)
            end
            if brk_25
                brk_25 = false
                break
            end
            if nxt_25
                nxt_25 = false
                next
            end
            v24 = (v24 + 1 rescue __num(v24) + 1)
        end
        break
        if v27
        end
    end
    if sw_2 <= 2
        puts((-9223372036854775808))
    end
    break
end
v1 = "b"
v39 = (0 > 3)
v84 = nil
v91 = (v84 - 1 rescue __php_op(:-, v84, 1))
v92 = fact_82(v91)
v86 = (v39 * v92 rescue __php_op(:*, v39, v92))
