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
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
v1 = 12
v2 = 5
v3 = (v1 + v2 rescue __php_op(:+, v1, v2))
puts(v3)
v5 = (!!__php_true(v1) ^ !!__php_true(v2))
puts(v5)
def gen_87(*)
    v89 = nil
    v91 = nil
    v94 = nil
    v1 = 12
    v1 += 1
    v69 = v1
    puts(v69)
    v70 = nil
    for v97 in __values(v70)
        redo
        puts(v97)
    end
    return
end
v37 = (v1 * v2 rescue __php_op(:*, v1, v2))
puts(v37)
v38 = nil
puts(v38)
v30 = nil
puts(v30)
v9 = (v1 << v2 rescue __php_op(:<<, v1, v2))
puts(v9)
v15 = (v1.to_s + v2.to_s)
puts(v15)
v16 = nil
v11 = (v1 % v16 rescue __php_op(:%, v1, v16))
puts(v11)
v13 = (v1 ** v2 rescue __php_op(:**, v1, v2))
puts(v13)
v55 = (!__php_true(v1))
puts(v55)
v23 = (!v1.eql?(v2))
v19 = (v23 != v2)
puts(v19)
puts(v23)
v24 = nil
puts(v24)
v62 = nil
v21 = (v1 < v62 rescue __php_op(:<, v1, v62))
puts(v21)
v25 = (v1 < v2 rescue __js_op(:<, v1, v2))
puts(v25)
v27 = (v1 <= 2)
puts(v27)
v31 = (v1 >= v2 rescue __php_op(:>=, v1, v2))
puts(v31)
v33 = (v1 <=> v2)
puts(v33)
v53 = (v1.nil? ? v2 : v1)
puts(v53)
v39 = (v1 != v2)
puts(v39)
v41 = (v1.to_s + v2.to_s)
puts(v41)
v43 = (v1 << v2 rescue __php_op(:<<, v1, v2))
puts(v43)
v45 = (v1 ^ v2 rescue __php_op(:^, v1, v2))
puts(v45)
v47 = (v21 ** v2 rescue __php_op(:**, v21, v2))
puts(v47)
v67 = v1
v1 = (v1 + 1 rescue __num(v1) + 1)
puts(v67)
v68 = nil
v83 = Array(v1)
v49 = (v68 >> v83)
puts(v49)
v91 = nil
v51 = __ushr(v91, v2)
puts(v51)
v52 = nil
puts(v53)
puts(v55)
v57 = (~v1 rescue ~__to_i(v1))
puts(v57)
v59 = (-v1 rescue -__num(v1))
puts(v59)
v1 = (v1 + 1 rescue __num(v1) + 1)
v63 = v1
puts(v63)
v1 = (v1 - 1 rescue __num(v1) - 1)
v65 = v1
puts(v65)
v1 += 1
v69 = v1
puts(v69)
v70 = nil
puts(v52)
v75 = __to_i(v15)
puts(v75)
v77 = __to_f(v1)
puts(v77)
v79 = v1.to_s
puts(v79)
v81 = (!!__js_true(v1))
puts(v81)
puts(v83)
v85 = __to_object(v1)
puts(v85)
