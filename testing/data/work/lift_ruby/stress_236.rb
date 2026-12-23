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
v13 = nil
v4 = [v13, 2]
v10 = nil
puts(v10, v13)
v20 = nil
v7 = [v20]
v8 = { v13 => v4, 1 => v7 }
begin
    v21 = 0
    v21 += 1
rescue StandardError => v59
end
v46 = nil
v43 = Float::NAN
v43 = (v43 + v46 rescue __js_op(:+, v43, v46))
puts(v43)
v42 = nil
for v10, v11 in __pairs(v42)
    v22 = 0
    v41 = v22
    v22 += 1
    if __js_true(v41)
        v44 = nil
        v51 = (v44.respond_to?(:call) ? v44.call(v46) : nil)
        v29 = (0 < 3)
        if v29
            v32 = StandardError.new("again")
            raise(v32)
        end
    end
    for v13 in __values(v11)
        v15 = (v13 == 2)
        if v15
            nxt_9 = true
            break
        end
        v13 = (v13 + 1 rescue __php_op(:+, v13, 1))
    end
    if nxt_9
        nxt_9 = false
        next
    end
end
