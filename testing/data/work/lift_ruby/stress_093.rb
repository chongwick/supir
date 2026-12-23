def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
def __js_or(left, right)
    __js_true(left) ? left : right
end
def __ushr(left, right)
    (__to_i(left) & 0xffffffff) >> (__to_i(right) & 31)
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
v2 = nil
v7 = nil
v1 = 0
v10 = 0
while true
    next
    next
    v13 = (v10 < 6)
    break unless v13
    v10 = (v10 + 1 rescue __num(v10) + 1)
    v15 = nil
    while __js_true(__js_or((v7 = v1), 4))
        return
        v20 = (v15 == 2)
        if v20
            v45 = 0
            while true
                while __js_try(:<, (v2 = nil), 10)
                    v34 = (1..4)
                    v43 = v34.each() do |v36|
                        v38 = (v36 == 2)
                        if v38
                            next 0
                        end
                        v31 = 0
                        v31 = (v31 + v36)
                    end
                    v1 = (v1 + v43 rescue __js_op(:+, v1, v43))
                    v2 = (v2 + 1 rescue __num(v2) + 1)
                end
                v47 = (v45 < 6 rescue __php_op(:<, v45, 6))
                break unless v47
                v25 = __ushr(v10, 3)
                if __php_true(v25)
                    brk_16 = true
                    break
                end
                v125 = __to_i(12)
                puts(v125)
                v45 = (v45 + 2 rescue __php_op(:+, v45, 2))
            end
            if brk_16
                brk_16 = false
                break
            end
            redo
            nxt_11 = true
            break
        end
        v15 = (v15 + 1 rescue __num(v15) + 1)
    end
    if nxt_11
        nxt_11 = false
        next
    end
    v10 = (v10 + 1 rescue __num(v10) + 1)
end
puts(v10, v15)
v2 = nil
v105 = (!__php_true(12))
puts(v105)
v106 = nil
v123 = (__php_true(12) ? v106 : "no")
puts(v123)
v124 = nil
puts(v124, v7)
