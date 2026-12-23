def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __js_and(left, right)
    __js_true(left) ? right : left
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
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v1 = 12
v2 = 5
v3 = (v1 + v2 rescue __js_op(:+, v1, v2))
puts(v3)
v5 = (v1 - v2 rescue __js_op(:-, v1, v2))
puts(v5)
v7 = (v1 * v2 rescue __js_op(:*, v1, v2))
puts(v7)
v9 = (v1 / v2 rescue __js_op(:/, v1, v2))
puts(v9)
v11 = (v1 % v2 rescue __js_op(:%, v1, v2))
puts(v11)
v13 = (v1 ** v2 rescue __js_op(:**, v1, v2))
puts(v13)
v15 = (v1.to_s + v2.to_s)
puts(v15)
v17 = (v1 == v2)
puts(v17)
v19 = (v1 != v2)
puts(v19)
v21 = (v1 == v2)
puts(v21)
v23 = (v1 != v2)
puts(v23)
v25 = (v1 < v2 rescue __js_op(:<, v1, v2))
puts(v25)
v27 = (v1 <= v2 rescue __js_op(:<=, v1, v2))
puts(v27)
v29 = (v1 > v2 rescue __js_op(:>, v1, v2))
puts(v29)
v31 = (v1 >= v2 rescue __js_op(:>=, v1, v2))
puts(v31)
v33 = (v1 <=> v2)
puts(v33)
v35 = __js_and(v1, v2)
puts(v35)
v37 = __js_or(v1, v2)
puts(v37)
v39 = (!!__js_true(v1) ^ !!__js_true(v2))
puts(v39)
v41 = (v1 & v2 rescue __js_op(:&, v1, v2))
puts(v41)
v43 = (v1 | v2 rescue __js_op(:|, v1, v2))
puts(v43)
v45 = (v1 ^ v2 rescue __js_op(:^, v1, v2))
puts(v45)
v47 = (v1 << v2 rescue __js_op(:<<, v1, v2))
puts(v47)
v49 = (v1 >> v2 rescue __js_op(:>>, v1, v2))
puts(v49)
v51 = __ushr(v1, v2)
puts(v51)
v53 = (v1.nil? ? v2 : v1)
puts(v53)
