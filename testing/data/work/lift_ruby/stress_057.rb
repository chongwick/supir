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
def __to_f(value)
    case value
    when true then 1.0
    else value.respond_to?(:to_f) ? value.to_f : 0.0
    end
end
def __to_object(value)
    case value
    when nil then {}
    when Hash then value
    when Array then value.each_with_index.to_h { |item, index| [index, item] }
    when Integer, Float, String, true, false then { "scalar" => value }
    else value
    end
end
v44 = nil
v1 = ""
v2 = 5
v96 = 0
v21 = (v1.eql?(v2))
puts(v21)
v22 = nil
v3 = (v96 % v22)
puts(v3)
v5 = (v1 - v2 rescue __php_op(:-, v1, v2))
puts(v5)
v77 = __to_f(v1)
puts(v77)
v15 = (v1.to_s + "yes".to_s)
puts(v15)
v16 = nil
puts(v16)
v70 = nil
puts(v70)
v87 = 0
puts(v87)
v95 = nil
puts(v95)
v50 = nil
v11 = (v1 % v50 rescue __php_op(:%, v1, v50))
puts(v11)
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v13)
v14 = nil
v85 = __to_object(v1)
v103 = (v85 % 2 rescue __js_op(:%, v85, 2))
if __js_true(v103)
end
v17 = (v1 == v2)
puts(v17)
v98 = 0
while true
    v89 = ->(*) do
        return v44
    end
    v100 = (v98 == 20)
    break unless v100
    while true
    v96 = (v96 / v98 rescue __js_op(:/, v96, v98))
    break
    break
    end
    redo
    v1 = (v1 + 1 rescue __num(v1) + 1)
end
v35 = (__php_true(v1) && __php_true(v2))
v19 = (v35 != v2)
puts(v19)
v43 = (v1 <= v2 rescue __php_op(:<=, v1, v2))
v23 = (v43 >> v2 rescue __php_op(:>>, v43, v2))
puts(v23)
v25 = (v1 < v2)
puts(v25)
v27 = (v1 <= v2 rescue __php_op(:<=, v1, v2))
puts(v27)
v29 = (v1 > v2 rescue __php_op(:>, v1, v2))
puts(v29)
v39 = (!!__php_true(v1) ^ !!__php_true(v2))
v31 = (v39 >= v2 rescue __php_op(:>=, v39, v2))
puts(v31)
puts(v14)
v34 = nil
Object.define_method(:f_88) do |*|
    v87 = 5
    return v1
end
puts(method(:f_88))
v37 = __ushr(v1, v2)
puts(v37)
puts(v39)
v41 = (v1 & v2 rescue __php_op(:&, v1, v2))
puts(v41)
puts(v89)
v44 = nil
v45 = (v37 ^ v2 rescue __php_op(:^, v37, v2))
puts(v45)
puts(v70)
v51 = __ushr(v1, v2)
puts(v51)
puts(v103)
v55 = (!__php_true(v1))
puts(v55)
v57 = (+v1 rescue __num(v1))
puts(v57)
v59 = (-v1 rescue -__num(v1))
puts(v59)
puts(v5)
v1 = (v1 + 1 rescue __num(v1) + 1)
v63 = v1
puts(v63)
v65 = v11
v11 = (v11 + 1 rescue __num(v11) + 1)
puts(v65)
v67 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v67)
v73 = (__js_true(v1) ? "yes" : "no")
puts(v73)
puts(v16)
puts(v77)
v79 = v1.to_s
puts(v79)
v81 = (!!__php_true(v14))
puts(v81)
v83 = Array(v34)
puts(v83)
puts(v85)
