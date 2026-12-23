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
def __values(object)
    case object
    when nil then []
    when Hash then object.values
    when Array then object.dup
    when String then object.chars
    else object.respond_to?(:each) ? object : object.instance_variables.map { |name| object.instance_variable_get(name) }
    end
end
def __pairs(object)
    case object
    when Hash then object.to_a
    when nil, Array, String then __values(object).each_with_index.map { |item, index| [index, item] }
    else
        return object.instance_variables.map { |name| [name.to_s.delete_prefix("@"), object.instance_variable_get(name)] } unless object.respond_to?(:each)
        Enumerator.new do |sink|
            index = -1
            object.each { |item| sink.yield(index += 1, item) }
        end
    end
end
v47 = nil
v44 = nil
v18 = nil
v22 = nil
v22 = ->(v24 = nil, *) do
    v21 = 0
    v21 = __js_or(v21, v24)
    v27 = (v21 < 5 rescue __js_op(:<, v21, 5))
    if v27
        v32 = nil
        puts(v32)
        v33 = nil
        v29 = (v22.respond_to?(:call) ? v22.call(v33) : nil)
    end
    return v21
end
puts(0, 4)
v64 = nil
v32 = v22.call(v64)
v4 = [1, 4]
v11 = nil
v8 = { v32 => v4, "b" => v11 }
while true
    for v10, v11 in __pairs(v8)
        v13 = nil
        v13 = (v13 + 1 rescue __php_op(:+, v13, 1))
        puts(v10, v13)
    end
    v7 = [3]
    v52 = (v7 < 4 rescue __js_op(:<, v7, 4))
    break unless v52
    v49 = 0
    v54 = (v49 == 2)
    if v54
        next
        v70 = nil
        v72 = (v70 == 1)
        if v72
            next
        end
    end
    while __js_try(:<, (v18 = 1), 10)
        v68 = (1..4)
        v77 = v68.each() do |v70|
            v65 = Float::NAN
            v65 = (v65 + v70)
        end
        v35 = __js_and(1, v77)
        v41 = v35
        v36 = 0
        v36 = (v36 + 1 rescue __num(v36) + 1)
    end
    v49 = (v49 + 1 rescue __num(v49) + 1)
end
while (v47 = __js_try(:<=, (v44 = 0), "a"))
    v2 = 1
    v2 = (v2 + 1 rescue __num(v2) + 1)
    v49 = 0
    for v13 in __values(v11)
        v13 = (v13 + 1 rescue __php_op(:+, v13, 1))
    end
    v7 = [3]
    if __js_true(v7)
        break
        v47 = (v47 - 1 rescue __num(v47) - 1)
        v63 = v47
        v15 = (v13 == v63)
        if v15
            next
        end
    end
    v47 = (v47 - 1 rescue __num(v47) - 1)
    v63 = v47
end
