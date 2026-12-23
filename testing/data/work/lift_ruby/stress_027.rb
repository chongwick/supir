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
v20 = nil
v19 = nil
v15 = nil
v35 = nil
v1 = 0
v35 = proc do |v36|
    v31 = (v35 | v36)
end
v10 = 0
while __js_try(:<, (v20 = ((v15 = 0) == (v19 = 2))), 6)
    v10 = (v10 + 1 rescue __num(v10) + 1)
    v33 = 4
    v33 = (v33 + 1 rescue __num(v33) + 1)
end
puts(10, v15)
v2 = 0
while __js_true(3)
    v18 = (v15 < 4 rescue __js_op(:<, v15, 4))
    v1 = (v1 + v18)
    v31 = 0
    v7 = v31
    v17 = 4
    v8 = v17
    v17 = (v17 + 1 rescue __num(v17) + 1)
    while __js_true(1)
        redo
        v25 = (v10 > v1 rescue __js_op(:>, v10, v1))
        if v25
            redo
            brk_3 = true
            break
            v38 = (v8 == 2)
            if v38
                return
                if v20
                    while true
                        v44 = 5
                        v44 = (v44 && v31)
                        break
                        break unless v19
                    end
                    nxt_3 = true
                    break
                end
                next
            end
        end
        v15 = (v15 + 1 rescue __num(v15) + 1)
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
puts(v1, 0)
