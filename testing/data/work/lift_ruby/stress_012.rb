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
v5 = [1, 2, 3, 4]
v6 = nil
while true
    break
    v16 = __js_try(:%, Float::INFINITY, 10)
    break unless v16
    v45 = (1..2)
    v46 = proc do |v47|
        v49 = (v47 < Float::NAN)
        if v49
            next 0
        end
        v42 = 0
        v42 = (v42 + v47)
    end
    v54 = v45.each(&v46)
    v12 = 0
    v12 = (v12 + v54 rescue __js_op(:+, v12, v54))
    v18 = v12
    v21 = 0
    v21 = (v21 - 1 rescue __num(v21) - 1)
    if __js_true(4)
        break
        while true
            v31 = (0 == Float::INFINITY)
            if v31
                nxt_14 = true
                break
            end
            break unless __js_true(v12)
            v26 = 0
            v26 = (v26 + 1 rescue __num(v26) + 1)
        end
        if nxt_14
            nxt_14 = false
            next
        end
        break
        break
        break
    end
end
v7 = ""
v8 = nil
v46 = proc do |v47|
    v49 = (v47 < Float::NAN)
    if v49
        next 0
    end
    v42 = 0
    v42 = (v42 + v47)
end
v6, v7, *v8 = *v46
v51 = 0
v51, v6 = *v5
puts(v6, v7, v8)
