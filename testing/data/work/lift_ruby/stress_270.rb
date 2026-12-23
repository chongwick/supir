def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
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
def __invoke(value, ...)
    value.respond_to?(:call) ? value.call(...) : nil
end
v35 = nil
v17 = nil
v1 = 0
v2 = nil
v2 = ->(v4 = nil, *) do
    v7 = ("b".to_s + 5.to_s)
    v28 = [v7, 2]
    v1 = (v2 + v28 rescue __js_op(:+, v2, v28))
    for v37 in __values(v17)
        v31 = [3]
        v37 = (v31 + 1 rescue __php_op(:+, v31, 1))
    end
    if __js_true(v7)
        v9 = __invoke("b", 2)
    end
    return v35
    return
    v39 = (v17 * v35 rescue __php_op(:*, v17, v35))
    if __php_true(v39)
        return
    end
end
v17 = ->(*) do
    v18 = __copy(v2)
    return
    v18 = (v18 + 5 rescue __php_op(:+, v18, 5))
    v16 = __copy(v18)
    return v18
end
puts(2)
puts(v1)
v18 = __copy(v2)
for v34, v35 in __pairs(v18)
    v7 = ("b".to_s + 5.to_s)
    puts("b", v7)
end
